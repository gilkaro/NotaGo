import { StyleSheet } from 'react-native';

export const colors = {
  primary: '#5716D9',
  primaryDark: '#4B20A8',
  text: '#2D1B4E',
  textSecondary: '#756B86',
  textMuted: '#999999',
  background: '#FFFFFF',
  surface: '#F4F0FB',
  border: '#DCDCDC',
  error: '#B42318',
  success: '#18794E',
  white: '#FFFFFF',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const radii = {
  sm: 8,
  md: 12,
  lg: 18,
  xl: 24,
  round: 9999,
} as const;

export const typography = {
  fontFamily: {
    regular: 'Poppins_400Regular',
    semibold: 'Poppins_600SemiBold',
  },
  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 22,
  },
} as const;

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
  },
  centered: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  header: {
    alignItems: 'center',
    backgroundColor: colors.primaryDark,
    borderBottomLeftRadius: radii.xl,
    borderBottomRightRadius: radii.xl,
    justifyContent: 'flex-end',
    paddingBottom: spacing.lg,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
  },
  heading: {
    color: colors.text,
    fontFamily: typography.fontFamily.semibold,
    fontSize: typography.fontSize.xl,
  },
  title: {
    color: colors.text,
    fontFamily: typography.fontFamily.semibold,
    fontSize: typography.fontSize.lg,
  },
  text: {
    color: colors.text,
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.fontSize.md,
  },
  mutedText: {
    color: colors.textSecondary,
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.fontSize.sm,
  },
  card: {
    backgroundColor: colors.background,
    borderRadius: radii.lg,
    elevation: 4,
    padding: spacing.lg,
    shadowColor: colors.primaryDark,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 14,
  },
  input: {
    backgroundColor: colors.background,
    borderColor: colors.border,
    borderRadius: radii.sm,
    borderWidth: 1,
    color: colors.text,
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.fontSize.md,
    minHeight: 44,
    paddingHorizontal: spacing.md,
  },
  button: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: radii.sm,
    justifyContent: 'center',
    minHeight: 48,
    paddingHorizontal: spacing.lg,
  },
  buttonText: {
    color: colors.white,
    fontFamily: typography.fontFamily.semibold,
    fontSize: typography.fontSize.md,
  },
  errorText: {
    color: colors.error,
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.fontSize.sm,
  },
  successText: {
    color: colors.success,
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.fontSize.sm,
  },
});
