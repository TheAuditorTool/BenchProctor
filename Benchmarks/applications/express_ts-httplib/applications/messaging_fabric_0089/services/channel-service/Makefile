CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = audit_manifest.cpp build_header.cpp channel_provision.cpp enrich_receipt.cpp enrich_snapshot.cpp publish_channel.cpp server_main.cpp validate_header.cpp validate_threshold.cpp
TARGET  = channel_provision

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
