
import socket
import ssl

hostname = "ac-3gszixb-shard-00-00.h0zj9hb.mongodb.net"

context = ssl.create_default_context()

try:
    with socket.create_connection((hostname, 27017), timeout=15) as sock:
        with context.wrap_socket(sock, server_hostname=hostname) as secure_sock:
            print("SSL CONNECTION SUCCESS!")
            print("TLS Version:", secure_sock.version())
            print("Certificate:", secure_sock.getpeercert())

except Exception as error:
    print("SSL CONNECTION FAILED:")
    print(repr(error))
