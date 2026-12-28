CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/libxml2
LDLIBS  = -lcurl -lxml2 -pthread
SOURCES = compact_signature.cpp convert_job.cpp format_ledger.cpp format_snapshot.cpp normalize_header.cpp rotate_signature.cpp server_main.cpp validate_signature.cpp
TARGET  = convert_job

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
