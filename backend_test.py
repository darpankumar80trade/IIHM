import requests
import sys
import json
from datetime import datetime

class SalonAPITester:
    def __init__(self, base_url="https://manan-salon.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.token = None
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def log_test(self, name, success, details=""):
        """Log test result"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
            print(f"✅ {name} - PASSED")
        else:
            print(f"❌ {name} - FAILED: {details}")
        
        self.test_results.append({
            "test": name,
            "status": "PASSED" if success else "FAILED",
            "details": details
        })

    def test_api_root(self):
        """Test API root endpoint"""
        try:
            response = requests.get(f"{self.api_url}/", timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            if success:
                details += f", Response: {response.json()}"
            self.log_test("API Root", success, details)
            return success
        except Exception as e:
            self.log_test("API Root", False, str(e))
            return False

    def test_reviews_endpoint(self):
        """Test Google Reviews endpoint (mocked)"""
        try:
            response = requests.get(f"{self.api_url}/reviews", timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            if success:
                reviews = response.json()
                details += f", Reviews count: {len(reviews)}"
            self.log_test("Google Reviews", success, details)
            return success
        except Exception as e:
            self.log_test("Google Reviews", False, str(e))
            return False

    def test_admin_login(self):
        """Test admin login"""
        try:
            login_data = {"username": "admin", "password": "admin123"}
            response = requests.post(f"{self.api_url}/admin/login", json=login_data, timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            
            if success:
                data = response.json()
                self.token = data.get('access_token')
                details += ", Token received"
            else:
                details += f", Response: {response.text}"
                
            self.log_test("Admin Login", success, details)
            return success
        except Exception as e:
            self.log_test("Admin Login", False, str(e))
            return False

    def test_admin_verify(self):
        """Test admin token verification"""
        if not self.token:
            self.log_test("Admin Verify", False, "No token available")
            return False
            
        try:
            headers = {"Authorization": f"Bearer {self.token}"}
            response = requests.get(f"{self.api_url}/admin/verify", headers=headers, timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            if success:
                details += f", User: {response.json().get('username')}"
            self.log_test("Admin Verify", success, details)
            return success
        except Exception as e:
            self.log_test("Admin Verify", False, str(e))
            return False

    def test_create_appointment(self):
        """Test appointment creation"""
        try:
            appointment_data = {
                "name": "Test User",
                "phone": "9876543210",
                "email": "test@example.com",
                "service": "Haircut & Styling",
                "date": "2025-01-20",
                "time": "10:00 AM",
                "message": "Test appointment"
            }
            response = requests.post(f"{self.api_url}/appointments", json=appointment_data, timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            
            if success:
                data = response.json()
                self.appointment_id = data.get('id')
                details += f", Appointment ID: {self.appointment_id}"
            else:
                details += f", Response: {response.text}"
                
            self.log_test("Create Appointment", success, details)
            return success
        except Exception as e:
            self.log_test("Create Appointment", False, str(e))
            return False

    def test_get_appointments(self):
        """Test getting appointments (admin only)"""
        if not self.token:
            self.log_test("Get Appointments", False, "No admin token")
            return False
            
        try:
            headers = {"Authorization": f"Bearer {self.token}"}
            response = requests.get(f"{self.api_url}/appointments", headers=headers, timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            
            if success:
                appointments = response.json()
                details += f", Appointments count: {len(appointments)}"
            else:
                details += f", Response: {response.text}"
                
            self.log_test("Get Appointments", success, details)
            return success
        except Exception as e:
            self.log_test("Get Appointments", False, str(e))
            return False

    def test_contact_message(self):
        """Test contact message creation"""
        try:
            contact_data = {
                "name": "Test Contact",
                "phone": "9876543210",
                "email": "contact@example.com",
                "message": "Test contact message"
            }
            response = requests.post(f"{self.api_url}/contact", json=contact_data, timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            
            if success:
                data = response.json()
                details += f", Message ID: {data.get('id')}"
            else:
                details += f", Response: {response.text}"
                
            self.log_test("Create Contact Message", success, details)
            return success
        except Exception as e:
            self.log_test("Create Contact Message", False, str(e))
            return False

    def test_get_contact_messages(self):
        """Test getting contact messages (admin only)"""
        if not self.token:
            self.log_test("Get Contact Messages", False, "No admin token")
            return False
            
        try:
            headers = {"Authorization": f"Bearer {self.token}"}
            response = requests.get(f"{self.api_url}/contact", headers=headers, timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            
            if success:
                messages = response.json()
                details += f", Messages count: {len(messages)}"
            else:
                details += f", Response: {response.text}"
                
            self.log_test("Get Contact Messages", success, details)
            return success
        except Exception as e:
            self.log_test("Get Contact Messages", False, str(e))
            return False

    def test_gallery_endpoints(self):
        """Test gallery endpoints"""
        # Test get gallery (public)
        try:
            response = requests.get(f"{self.api_url}/gallery", timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            
            if success:
                images = response.json()
                details += f", Images count: {len(images)}"
            else:
                details += f", Response: {response.text}"
                
            self.log_test("Get Gallery Images", success, details)
        except Exception as e:
            self.log_test("Get Gallery Images", False, str(e))

        # Test create gallery image (admin only)
        if self.token:
            try:
                headers = {"Authorization": f"Bearer {self.token}"}
                gallery_data = {
                    "title": "Test Image",
                    "category": "salon",
                    "image_url": "https://example.com/test.jpg"
                }
                response = requests.post(f"{self.api_url}/gallery", json=gallery_data, headers=headers, timeout=10)
                success = response.status_code == 200
                details = f"Status: {response.status_code}"
                
                if success:
                    data = response.json()
                    details += f", Image ID: {data.get('id')}"
                else:
                    details += f", Response: {response.text}"
                    
                self.log_test("Create Gallery Image", success, details)
            except Exception as e:
                self.log_test("Create Gallery Image", False, str(e))

    def test_certificates_endpoints(self):
        """Test certificates endpoints"""
        # Test get certificates (public)
        try:
            response = requests.get(f"{self.api_url}/certificates", timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            
            if success:
                certs = response.json()
                details += f", Certificates count: {len(certs)}"
            else:
                details += f", Response: {response.text}"
                
            self.log_test("Get Certificates", success, details)
        except Exception as e:
            self.log_test("Get Certificates", False, str(e))

        # Test create certificate (admin only)
        if self.token:
            try:
                headers = {"Authorization": f"Bearer {self.token}"}
                cert_data = {
                    "title": "Test Certificate",
                    "description": "Test certificate description",
                    "image_url": "https://example.com/cert.jpg"
                }
                response = requests.post(f"{self.api_url}/certificates", json=cert_data, headers=headers, timeout=10)
                success = response.status_code == 200
                details = f"Status: {response.status_code}"
                
                if success:
                    data = response.json()
                    details += f", Certificate ID: {data.get('id')}"
                else:
                    details += f", Response: {response.text}"
                    
                self.log_test("Create Certificate", success, details)
            except Exception as e:
                self.log_test("Create Certificate", False, str(e))

    def run_all_tests(self):
        """Run all API tests"""
        print("🚀 Starting IIHM BY MANAN Salon API Tests...")
        print(f"Testing against: {self.base_url}")
        print("=" * 60)

        # Basic connectivity tests
        self.test_api_root()
        self.test_reviews_endpoint()

        # Authentication tests
        self.test_admin_login()
        self.test_admin_verify()

        # Appointment tests
        self.test_create_appointment()
        self.test_get_appointments()

        # Contact tests
        self.test_contact_message()
        self.test_get_contact_messages()

        # Gallery tests
        self.test_gallery_endpoints()

        # Certificate tests
        self.test_certificates_endpoints()

        # Print summary
        print("=" * 60)
        print(f"📊 Test Results: {self.tests_passed}/{self.tests_run} tests passed")
        success_rate = (self.tests_passed / self.tests_run) * 100 if self.tests_run > 0 else 0
        print(f"📈 Success Rate: {success_rate:.1f}%")
        
        if self.tests_passed == self.tests_run:
            print("🎉 All tests passed!")
            return 0
        else:
            print("⚠️  Some tests failed. Check the details above.")
            return 1

def main():
    tester = SalonAPITester()
    return tester.run_all_tests()

if __name__ == "__main__":
    sys.exit(main())