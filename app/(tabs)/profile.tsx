import { AppButton } from '@/components/ui';
import { Fonts, Radius, Shadow, ThemeMode } from '@/constants/theme';
import { useUser } from '@/context/UserContext';
import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
  Alert,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type ProfileForm = { email: string; firstName: string; lastName: string; bio: string };

const THEME_OPTIONS: { mode: ThemeMode; label: string; emoji: string; description: string }[] = [
  { mode: 'light', label: 'Light', emoji: '☀️', description: 'Clean and bright' },
  { mode: 'dark', label: 'Dark', emoji: '🌙', description: 'Easy on the eyes' },
  { mode: 'custom', label: 'Forest Dusk', emoji: '🌿', description: 'A calming green palette' },
];

function ThemePickerModal({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const { colors, themeMode, setThemeMode, isSystemTheme, setIsSystemTheme } = useUser();

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <View style={{
          flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
          paddingHorizontal: 20, paddingTop: 20, paddingBottom: 12,
          borderBottomWidth: 1, borderBottomColor: colors.border,
        }}>
          <Text style={{ fontSize: 18, fontFamily: Fonts.bold, color: colors.ink }}>Appearance</Text>
          <TouchableOpacity onPress={onClose} activeOpacity={0.7}
            style={{ backgroundColor: colors.border, borderRadius: Radius.full, paddingVertical: 6, paddingHorizontal: 14 }}>
            <Text style={{ fontSize: 13, fontFamily: Fonts.semiBold, color: colors.ink2 }}>Done</Text>
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={{ padding: 20 }}>
          <View style={{
            flexDirection: 'row', alignItems: 'center',
            backgroundColor: colors.surface, borderRadius: Radius.lg,
            padding: 16, marginBottom: 20,
            borderWidth: 1, borderColor: colors.border,
          }}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 15, fontFamily: Fonts.bold, color: colors.ink }}>Use System Theme</Text>
              <Text style={{ fontSize: 12, color: colors.muted, marginTop: 2 }}>Follows your device appearance</Text>
            </View>
            <Switch
              value={isSystemTheme}
              onValueChange={setIsSystemTheme}
              trackColor={{ false: colors.border, true: colors.g2 }}
              thumbColor={colors.surface}
            />
          </View>

          <Text style={{
            fontSize: 11, fontFamily: Fonts.bold, letterSpacing: 0.9,
            textTransform: 'uppercase', color: colors.muted,
            marginBottom: 10, marginLeft: 2,
          }}>Choose Theme</Text>

          {THEME_OPTIONS.map((opt) => {
            const selected = !isSystemTheme && themeMode === opt.mode;
            return (
              <TouchableOpacity
                key={opt.mode}
                onPress={() => setThemeMode(opt.mode)}
                activeOpacity={0.75}
                style={{
                  flexDirection: 'row', alignItems: 'center',
                  backgroundColor: selected ? colors.g2 + '20' : colors.surface,
                  borderWidth: 1.5,
                  borderColor: selected ? colors.g2 : colors.border,
                  borderRadius: Radius.lg,
                  padding: 16, marginBottom: 10,
                }}
              >
                <Text style={{ fontSize: 26, marginRight: 14 }}>{opt.emoji}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 15, fontFamily: Fonts.bold, color: colors.ink }}>{opt.label}</Text>
                  <Text style={{ fontSize: 12, color: colors.muted, marginTop: 2 }}>{opt.description}</Text>
                </View>
                {selected && (
                  <View style={{
                    width: 22, height: 22, borderRadius: 11,
                    backgroundColor: colors.g2, alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Text style={{ color: '#fff', fontSize: 12, fontFamily: Fonts.bold }}>✓</Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}

          <Text style={{
            fontSize: 11, fontFamily: Fonts.bold, letterSpacing: 0.9,
            textTransform: 'uppercase', color: colors.muted,
            marginTop: 10, marginBottom: 10, marginLeft: 2,
          }}>Color Preview</Text>

          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
            {([
              [colors.g2, 'Primary'],
              [colors.g3, 'Secondary'],
              [colors.surface, 'Surface'],
              [colors.ink, 'Text'],
              [colors.g5, 'Accent'],
              [colors.red, 'Error'],
            ] as [string, string][]).map(([hex, label]) => (
              <View key={label} style={{ alignItems: 'center', gap: 4 }}>
                <View style={{
                  width: 48, height: 48, borderRadius: Radius.md,
                  backgroundColor: hex, borderWidth: 1, borderColor: colors.border,
                }} />
                <Text style={{ fontSize: 10, color: colors.muted, fontFamily: Fonts.regular }}>{label}</Text>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
}

function InfoRow({
  icon, iconBg, label, value, editable,
  onChangeText, error, keyboardType, placeholder, colors,
}: {
  icon: string; iconBg: string; label: string;
  value: string; editable: boolean;
  onChangeText?: (t: string) => void;
  error?: string; keyboardType?: 'default' | 'email-address';
  placeholder?: string;
  colors: ReturnType<typeof useUser>['colors'];
}) {
  return (
    <View>
      <View style={[ir.row, { borderBottomColor: colors.border + '80' }]}>
        <View style={[ir.iconWrap, { backgroundColor: iconBg }]}>
          <Text style={{ fontSize: 15 }}>{icon}</Text>
        </View>
        <View style={ir.content}>
          <Text style={[ir.label, { color: colors.muted }]}>{label}</Text>
          <TextInput
            style={[ir.input, { color: editable ? colors.g2 : colors.ink }]}
            value={value}
            onChangeText={onChangeText}
            editable={editable}
            keyboardType={keyboardType ?? 'default'}
            autoCapitalize={keyboardType === 'email-address' ? 'none' : 'words'}
            placeholder={placeholder}
            placeholderTextColor={colors.placeholder}
          />
        </View>
        {!editable && <Text style={[ir.arrow, { color: colors.muted }]}>›</Text>}
      </View>
      {!!error && (
        <View style={ir.errWrap}>
          <Text style={[ir.errText, { color: colors.red }]}>⚠ {error}</Text>
        </View>
      )}
    </View>
  );
}

const ir = StyleSheet.create({
  row: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    paddingHorizontal: 16, paddingVertical: 12,
    borderBottomWidth: 1,
  },
  iconWrap: { width: 34, height: 34, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  content: { flex: 1 },
  label: {
    fontSize: 10, fontFamily: Fonts.bold,
    letterSpacing: 0.9, textTransform: 'uppercase', marginBottom: 3,
  },
  input: { fontSize: 14, fontFamily: Fonts.medium, padding: 0, margin: 0 },
  arrow: { fontSize: 18 },
  errWrap: { paddingHorizontal: 62, marginTop: -4, marginBottom: 8 },
  errText: { fontSize: 11, fontFamily: Fonts.medium },
});

function SettingsRow({ icon, iconBg, label, value, onPress, colors }: {
  icon: string; iconBg: string; label: string; value: string;
  onPress: () => void; colors: ReturnType<typeof useUser>['colors'];
}) {
  return (
    <TouchableOpacity style={[ir.row, { borderBottomColor: colors.border + '80' }]} onPress={onPress} activeOpacity={0.7}>
      <View style={[ir.iconWrap, { backgroundColor: iconBg }]}>
        <Text style={{ fontSize: 15 }}>{icon}</Text>
      </View>
      <View style={ir.content}>
        <Text style={[ir.label, { color: colors.muted }]}>{label}</Text>
        <Text style={[ir.input, { color: colors.ink }]}>{value}</Text>
      </View>
      <Text style={[ir.arrow, { color: colors.muted }]}>›</Text>
    </TouchableOpacity>
  );
}

function Card({ title, iconLabel, children, colors }: {
  title: string; iconLabel: string; children: React.ReactNode;
  colors: ReturnType<typeof useUser>['colors'];
}) {
  return (
    <View style={[cd.card, Shadow.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={[cd.head, { borderBottomColor: colors.border }]}>
        <Text style={[cd.headTitle, { color: colors.muted }]}>{title}</Text>
        <Text style={{ fontSize: 14 }}>{iconLabel}</Text>
      </View>
      <View>{children}</View>
    </View>
  );
}

const cd = StyleSheet.create({
  card: {
    marginHorizontal: 20, marginBottom: 14,
    borderRadius: 20, borderWidth: 1.5, overflow: 'hidden',
  },
  head: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 13,
    borderBottomWidth: 1,
  },
  headTitle: {
    fontSize: 10.5, fontFamily: Fonts.bold,
    letterSpacing: 1.1, textTransform: 'uppercase',
  },
});

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user, setUser, logout, colors, themeMode } = useUser();
  const [isEditing, setIsEditing] = useState(false);
  const [themeModalVisible, setThemeModalVisible] = useState(false);

  const { control, handleSubmit, reset, formState: { errors } } = useForm<ProfileForm>({
    defaultValues: {
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      bio: user.bio,
    },
  });

  useEffect(() => {
    reset({ email: user.email, firstName: user.firstName, lastName: user.lastName, bio: user.bio });
  }, [user]);

  const displayName = user.firstName
    ? user.lastName ? `${user.firstName} ${user.lastName}` : user.firstName
    : 'User';

  const themeLabel = themeMode === 'light' ? 'Light ☀️' : themeMode === 'dark' ? 'Dark 🌙' : 'Forest Dusk 🌿';

  const pickAvatar = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') { Alert.alert('Permission needed', 'Allow photo access to change your avatar.'); return; }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true, aspect: [1, 1], quality: 0.8,
    });
    if (!result.canceled && result.assets[0]) {
      setUser({ avatar: result.assets[0].uri });
    }
  };

  const pickCover = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') return;
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true, aspect: [16, 9], quality: 0.8,
    });
    if (!result.canceled && result.assets[0]) {
      setUser({ coverPhoto: result.assets[0].uri });
    }
  };

  const onSave = (data: ProfileForm) => {
    setUser({ email: data.email, firstName: data.firstName, lastName: data.lastName, bio: data.bio });
    setIsEditing(false);
    Alert.alert('✅ Saved', 'Your profile has been updated.');
  };

  const onCancel = () => {
    reset({ email: user.email, firstName: user.firstName, lastName: user.lastName, bio: user.bio });
    setIsEditing(false);
  };

  const confirmLogout = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: () => {
          logout();
          router.dismissAll();
          router.replace('/');
        },
      },
    ]);
  };

  return (
    <View style={[s.root, { paddingTop: insets.top, backgroundColor: colors.soft }]}>
      <ThemePickerModal visible={themeModalVisible} onClose={() => setThemeModalVisible(false)} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: insets.bottom + 80 }}>

        <View style={s.coverWrap}>
          {user.coverPhoto
            ? <Image source={{ uri: user.coverPhoto }} style={s.coverImg} resizeMode="cover" />
            : <LinearGradient colors={[colors.g1, colors.g2, colors.g3]} style={s.coverImg} />
          }
          <LinearGradient colors={['rgba(13,27,18,0.25)', 'rgba(13,27,18,0.65)']} style={StyleSheet.absoluteFill} />
          <View style={s.coverTopbar}>
            <View style={{ width: 36 }} />
            <Text style={s.coverTitle}>My Profile</Text>
            <TouchableOpacity
              style={[s.editPill, isEditing && s.editPillActive]}
              onPress={() => isEditing ? onCancel() : setIsEditing(true)}
              activeOpacity={0.85}
            >
              <Text style={[s.editPillText, isEditing && { color: colors.g2 }]}>
                {isEditing ? 'Cancel' : 'Edit'}
              </Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={s.changeCover} onPress={pickCover} activeOpacity={0.8}>
            <Text style={s.changeCoverText}>📷  Change Cover</Text>
          </TouchableOpacity>
        </View>

        <View style={[s.avStatsRow, { backgroundColor: colors.surface }]}>
          <View style={s.avWrap}>
            {user.avatar
              ? <Image source={{ uri: user.avatar }} style={[s.avImg, { borderColor: colors.surface }]} />
              : (
                <LinearGradient colors={[colors.g3, colors.g4]} style={[s.avImg, { borderColor: colors.surface }]}>
                  <Text style={s.avInitial}>{(user.firstName || 'U')[0].toUpperCase()}</Text>
                </LinearGradient>
              )
            }
            <TouchableOpacity style={[s.avEditBtn, { backgroundColor: colors.g2, borderColor: colors.surface }]} onPress={pickAvatar} activeOpacity={0.85}>
              <Text style={{ fontSize: 12 }}>✏️</Text>
            </TouchableOpacity>
          </View>
          <View style={s.statsRow}>
            {[['1', 'Recipes'], ['2', 'Friends'], ['3', 'Likes']].map(([num, lbl]) => (
              <View key={lbl} style={s.stat}>
                <Text style={[s.statNum, { color: colors.ink }]}>{num}</Text>
                <Text style={[s.statLbl, { color: colors.muted }]}>{lbl}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={[s.nameArea, { backgroundColor: colors.surface }]}>
          <Text style={[s.displayName, { color: colors.ink }]}>{displayName}</Text>
          <Text style={[s.displayEmail, { color: colors.muted }]}>{user.email || 'Tap Edit to add email'}</Text>
          {user.bio ? <Text style={[s.displayBio, { color: colors.muted }]}>{user.bio}</Text> : null}
        </View>

        {isEditing && (
          <TouchableOpacity style={[s.photoHint, { backgroundColor: colors.g6, borderColor: colors.g4 }]} onPress={pickAvatar} activeOpacity={0.8}>
            <View style={[s.photoHintIcon, { backgroundColor: colors.g3 }]}>
              <Text style={{ fontSize: 20 }}>📸</Text>
            </View>
            <View>
              <Text style={[s.photoHintTitle, { color: colors.g1 }]}>Update Profile Photo</Text>
              <Text style={[s.photoHintSub, { color: colors.muted }]}>JPG, PNG · Max 5MB</Text>
            </View>
          </TouchableOpacity>
        )}

        <Card title="Account Information" iconLabel="👤" colors={colors}>
          <Controller control={control} name="email"
            rules={{ required: 'Email required', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' } }}
            render={({ field: { onChange, value } }) => (
              <InfoRow icon="📧" iconBg="#dde8ff" label="Email"
                value={value} editable={isEditing} onChangeText={onChange}
                keyboardType="email-address" placeholder="your@email.com"
                error={errors.email?.message} colors={colors}
              />
            )}
          />
          <Controller control={control} name="firstName"
            rules={{ required: 'First name required', minLength: { value: 2, message: 'At least 2 chars' } }}
            render={({ field: { onChange, value } }) => (
              <InfoRow icon="🪪" iconBg="#d8f3dc" label="First Name"
                value={value} editable={isEditing} onChangeText={onChange}
                placeholder="First name" error={errors.firstName?.message} colors={colors}
              />
            )}
          />
          <Controller control={control} name="lastName"
            rules={{ required: 'Last name required', minLength: { value: 2, message: 'At least 2 chars' } }}
            render={({ field: { onChange, value } }) => (
              <InfoRow icon="🪪" iconBg="#fff3e0" label="Last Name"
                value={value} editable={isEditing} onChangeText={onChange}
                placeholder="Last name" error={errors.lastName?.message} colors={colors}
              />
            )}
          />
          <Controller control={control} name="bio"
            render={({ field: { onChange, value } }) => (
              <InfoRow icon="📝" iconBg="#fce4ec" label="Bio"
                value={value} editable={isEditing} onChangeText={onChange}
                placeholder="Tell the community about you" colors={colors}
              />
            )}
          />
        </Card>

        <Card title="Preferences" iconLabel="⚙️" colors={colors}>
          <SettingsRow icon="🔔" iconBg="#d8f3dc" label="Notifications" value="Enabled"
            onPress={() => Alert.alert('Coming soon!', 'Notification settings')} colors={colors} />
          <SettingsRow icon="🔒" iconBg="#dde8ff" label="Privacy" value="Public profile"
            onPress={() => Alert.alert('Coming soon!', 'Privacy settings')} colors={colors} />
          <SettingsRow icon="🎨" iconBg="#fff3e0" label="Theme" value={themeLabel}
            onPress={() => setThemeModalVisible(true)} colors={colors} />
        </Card>

        {isEditing && (
          <View style={s.actions}>
            <AppButton label="Save Changes" onPress={handleSubmit(onSave)} />
            <AppButton label="Cancel" variant="outline" onPress={onCancel} style={{ marginTop: 10 }} />
          </View>
        )}

        <TouchableOpacity
          style={[s.logoutBtn, { backgroundColor: colors.red + '1A', borderColor: colors.red + '33' }]}
          onPress={confirmLogout} activeOpacity={0.85}
        >
          <Text style={[s.logoutBtnText, { color: colors.red }]}>Sign Out</Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1 },

  coverWrap: { height: 220, position: 'relative', overflow: 'hidden' },
  coverImg: { position: 'absolute', inset: 0, width: '100%', height: '100%' } as any,
  coverTopbar: {
    position: 'absolute', top: 12, left: 0, right: 0,
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', paddingHorizontal: 18,
  },
  coverTitle: { fontSize: 16, fontFamily: Fonts.bold, color: '#ffffff' },
  editPill: {
    backgroundColor: 'rgba(255,255,255,0.2)', borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)', borderRadius: Radius.full,
    paddingVertical: 7, paddingHorizontal: 18,
  },
  editPillActive: { backgroundColor: 'rgba(255,255,255,0.95)' },
  editPillText: { fontSize: 13, fontFamily: Fonts.bold, color: '#ffffff' },
  changeCover: {
    position: 'absolute', bottom: 12, right: 14,
    backgroundColor: 'rgba(0,0,0,0.45)', borderRadius: 12,
    paddingVertical: 5, paddingHorizontal: 11,
  },
  changeCoverText: { fontSize: 11, fontFamily: Fonts.semiBold, color: 'rgba(255,255,255,0.85)' },

  avStatsRow: {
    flexDirection: 'row', alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: 22, marginTop: -50, marginBottom: 6,
    paddingBottom: 0,
  },
  avWrap: { width: 96, height: 96, position: 'relative' },
  avImg: {
    width: 96, height: 96, borderRadius: 48,
    borderWidth: 4, overflow: 'hidden',
    alignItems: 'center', justifyContent: 'center',
  },
  avInitial: { fontSize: 38, fontFamily: Fonts.bold, color: '#ffffff' },
  avEditBtn: {
    position: 'absolute', bottom: 2, right: 2,
    width: 30, height: 30, borderRadius: 15,
    borderWidth: 2.5,
    alignItems: 'center', justifyContent: 'center',
    ...Shadow.card,
  },
  statsRow: { flexDirection: 'row', gap: 18, paddingBottom: 8 },
  stat: { alignItems: 'center' },
  statNum: { fontSize: 22, fontFamily: Fonts.bold, lineHeight: 24 },
  statLbl: { fontSize: 10, fontFamily: Fonts.bold, letterSpacing: 0.5, textTransform: 'uppercase', marginTop: 2 },

  nameArea: { paddingHorizontal: 22, paddingVertical: 6, marginBottom: 14 },
  displayName: { fontSize: 24, fontFamily: Fonts.bold, lineHeight: 26, marginBottom: 3 },
  displayEmail: { fontSize: 13, fontFamily: Fonts.regular },
  displayBio: { fontSize: 12.5, fontFamily: Fonts.regular, marginTop: 4 },

  photoHint: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    marginHorizontal: 20, marginBottom: 14,
    borderWidth: 1.5, borderStyle: 'dashed',
    borderRadius: 16, padding: 14,
  },
  photoHintIcon: { width: 42, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  photoHintTitle: { fontSize: 13, fontFamily: Fonts.bold, marginBottom: 2 },
  photoHintSub: { fontSize: 11.5, fontFamily: Fonts.regular },

  actions: { paddingHorizontal: 20, marginBottom: 14 },

  logoutBtn: {
    height: 50, borderRadius: 16,
    marginHorizontal: 20, marginBottom: 14,
    alignItems: 'center', justifyContent: 'center',
    flexDirection: 'row', gap: 6,
    borderWidth: 1,
  },
  logoutBtnText: { fontSize: 15, fontFamily: Fonts.semiBold },
});