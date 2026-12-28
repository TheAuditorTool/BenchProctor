CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -pthread
SOURCES = archive_mapping.cpp audit_partner.cpp compact_batch.cpp enrich_webhook.cpp fetch_digest.cpp queue_bridge.cpp render_manifest.cpp resolve_mapping.cpp server_main.cpp
TARGET  = queue_bridge

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
