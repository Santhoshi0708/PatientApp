import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  // Email validation
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$|^\d{10}$/;
    return emailRegex.test(email);
  };

  // Handle login
  const handleLogin = async () => {
    setEmailError('');
    setPasswordError('');

    // Validation
    if (!email.trim()) {
      setEmailError('Mobile number or email is required');
      return;
    }

    if (!validateEmail(email)) {
      setEmailError('Please enter a valid mobile number or email');
      return;
    }

    if (!password) {
      setPasswordError('Password is required');
      return;
    }

    if (password.length < 6) {
      setPasswordError('Password must be at least 6 characters');
      return;
    }

    if (!agreeToTerms) {
      Alert.alert('Terms & Conditions', 'Please agree to the Terms & Conditions to continue');
      return;
    }

    try {
      setLoading(true);
      
      // TODO: Replace with actual API call
      // const response = await loginUser(email, password);
      
      // Simulate API call
      setTimeout(() => {
        setLoading(false);
        Alert.alert('Success', 'Login successful!');
        // Navigate to home screen
        navigation.replace('Home');
      }, 2000);

    } catch (error) {
      setLoading(false);
      Alert.alert('Login Failed', error.message || 'An error occurred during login');
    }
  };

  // Handle forgot password
  const handleForgotPassword = () => {
    if (!email.trim()) {
      Alert.alert('Email Required', 'Please enter your email or mobile number');
      return;
    }
    Alert.alert('Password Reset', 'Check your email for password reset instructions');
    // Navigate to forgot password screen
    // navigation.navigate('ForgotPassword');
  };

  // Handle sign up navigation
  const handleSignUp = () => {
    navigation.navigate('Onboarding');
  };

  // Handle terms & conditions
  const handleTermsAndConditions = () => {
    // Navigate to terms screen
    // navigation.navigate('TermsAndConditions');
    Alert.alert('Terms & Conditions', 'Open full Terms & Conditions');
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient
          colors={['#f8f9fa', '#ffffff']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradient}
        >
          {/* Header with Doctor Illustration */}
          <View style={styles.headerContainer}>
            <View style={styles.illustrationContainer}>
              <Image
                source={require('../../assets/images/Appointment.png')}
                style={styles.doctorImage}
                resizeMode="contain"
              />
            </View>

            <Text style={styles.brandName}>Smart Health</Text>
          </View>

          {/* Login Form Container */}
          <View style={styles.formContainer}>
            {/* Welcome Text */}
            <Text style={styles.loginTitle}>User Login</Text>
            <Text style={styles.welcomeText}>Hi, Welcome Back!</Text>

            {/* Email/Mobile Input */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Mobile Number / Email Id</Text>
              <TextInput
                style={[styles.input, emailError && styles.inputError]}
                placeholder="Mobile number / Email Id"
                placeholderTextColor="#999"
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  setEmailError('');
                }}
                keyboardType="email-address"
                editable={!loading}
              />
              {emailError && <Text style={styles.errorText}>{emailError}</Text>}
            </View>

            {/* Password Input */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Password</Text>
              <View style={[styles.passwordContainer, passwordError && styles.inputError]}>
                <View style={styles.passwordInputWrapper}>
                  <Text style={styles.lockIcon}>🔒</Text>
                  <TextInput
                    style={styles.passwordInput}
                    placeholder="Enter your password"
                    placeholderTextColor="#999"
                    secureTextEntry={!showPassword}
                    value={password}
                    onChangeText={(text) => {
                      setPassword(text);
                      setPasswordError('');
                    }}
                    editable={!loading}
                  />
                </View>
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  disabled={loading}
                >
                  <Text style={styles.eyeIcon}>{showPassword ? '👁️' : '👁️‍🗨️'}</Text>
                </TouchableOpacity>
              </View>
              {passwordError && <Text style={styles.errorText}>{passwordError}</Text>}
            </View>

            {/* Remember Me and Forgot Password */}
            <View style={styles.rememberForgotContainer}>
              <TouchableOpacity
                style={styles.checkboxContainer}
                onPress={() => setRememberMe(!rememberMe)}
                disabled={loading}
              >
                <View style={[styles.checkbox, rememberMe && styles.checkboxChecked]}>
                  {rememberMe && <Text style={styles.checkmark}>✓</Text>}
                </View>
                <Text style={styles.checkboxLabel}>Remember me</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={handleForgotPassword} disabled={loading}>
                <Text style={styles.forgotPasswordLink}>Forgot Password?</Text>
              </TouchableOpacity>
            </View>

            {/* Terms & Conditions */}
            <View style={styles.termsContainer}>
              <TouchableOpacity
                style={styles.checkboxContainer}
                onPress={() => setAgreeToTerms(!agreeToTerms)}
                disabled={loading}
              >
                <View style={[styles.checkbox, agreeToTerms && styles.checkboxChecked]}>
                  {agreeToTerms && <Text style={styles.checkmark}>✓</Text>}
                </View>
                <View style={styles.termsTextContainer}>
                  <Text style={styles.checkboxLabel}>I have read and agreed to </Text>
                  <TouchableOpacity onPress={handleTermsAndConditions} disabled={loading}>
                    <Text style={styles.termsLink}>Terms & Conditions</Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            </View>

            {/* Login Button */}
            <TouchableOpacity
              style={[styles.loginButton, loading && styles.loginButtonDisabled]}
              onPress={handleLogin}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator size="large" color="#fff" />
              ) : (
                <Text style={styles.loginButtonText}>Login</Text>
              )}
            </TouchableOpacity>

            {/* Sign Up Link */}
            <View style={styles.signUpContainer}>
              <Text style={styles.signUpText}>Don't have an account? </Text>
              <TouchableOpacity onPress={handleSignUp} disabled={loading}>
                <Text style={styles.signUpLink}>Sign Up</Text>
              </TouchableOpacity>
            </View>
          </View>
        </LinearGradient>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    flexGrow: 1,
  },
  gradient: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 40,
    marginTop: 20,
  },
  illustrationContainer: {
    alignItems: 'center',
    marginBottom: 20,
    height: 200,
    width: '100%',
  },
  doctorImage: {
    width: 180,
    height: 180,
  },
  doctorBackground: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#a8e6e6',
    position: 'absolute',
    top: 20,
    left: '50%',
    marginLeft: -80,
    opacity: 0.6,
  },
  doctorIcon: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#c8f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
    marginTop: 40,
  },
  doctorEmoji: {
    fontSize: 60,
  },
  brandName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#001a4d',
    letterSpacing: 0.5,
  },
  formContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 30,
  },
  loginTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#000',
    marginBottom: 8,
    textAlign: 'center',
  },
  welcomeText: {
    fontSize: 16,
    color: '#1e5a96',
    marginBottom: 30,
    textAlign: 'center',
    fontWeight: '500',
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
    backgroundColor: '#f5f5f5',
    color: '#000',
  },
  inputError: {
    borderColor: '#ff6b6b',
    backgroundColor: '#ffe6e6',
  },
  errorText: {
    color: '#ff6b6b',
    fontSize: 12,
    marginTop: 4,
    fontWeight: '500',
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 12,
  },
  passwordInputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  lockIcon: {
    fontSize: 18,
    marginRight: 10,
  },
  passwordInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 14,
    color: '#000',
  },
  eyeIcon: {
    fontSize: 18,
    padding: 8,
  },
  rememberForgotContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: '#d0d0d0',
    borderRadius: 4,
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#1e5a96',
    borderColor: '#1e5a96',
  },
  checkmark: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  checkboxLabel: {
    fontSize: 13,
    color: '#000',
  },
  forgotPasswordLink: {
    fontSize: 13,
    color: '#1e5a96',
    fontWeight: '600',
  },
  termsContainer: {
    marginBottom: 30,
  },
  termsTextContainer: {
    flexDirection: 'row',
    flex: 1,
  },
  termsLink: {
    fontSize: 13,
    color: '#1e5a96',
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  loginButton: {
    backgroundColor: '#001a4d',
    borderRadius: 25,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  loginButtonDisabled: {
    opacity: 0.7,
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  signUpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  signUpText: {
    fontSize: 13,
    color: '#666',
  },
  signUpLink: {
    fontSize: 13,
    color: '#1e5a96',
    fontWeight: '700',
  },
});

export default LoginScreen;
