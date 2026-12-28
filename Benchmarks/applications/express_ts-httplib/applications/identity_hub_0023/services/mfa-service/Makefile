CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lpq -pthread
SOURCES = annotate_snapshot.cpp merge_session.cpp mfa_verify.cpp normalize_device.cpp resolve_device.cpp server_main.cpp validate_config.cpp verify_summary.cpp verify_token.cpp
TARGET  = mfa_verify

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
