# set the directory where the certificates will be stored
CERT_DIR="cert"

# create the directory if it doesn't exist
mkdir -p "$CERT_DIR"

# generate the private key (RSA 2048-bit)
openssl genpkey -algorithm RSA -out "$CERT_DIR/private-key.pem" -pkeyopt rsa_keygen_bits:2048

# generate the public key from private key
openssl rsa -in "$CERT_DIR/private-key.pem" -pubout -out "$CERT_DIR/public-key.pub"


# generate successful message
echo "Keys generated successfully in $CERT_DIR folder."