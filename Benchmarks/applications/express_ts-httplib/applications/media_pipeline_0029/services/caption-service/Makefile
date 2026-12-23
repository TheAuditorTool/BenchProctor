CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lcurl -lpq -pthread
SOURCES = annotate_bundle.cpp archive_policy.cpp audit_index.cpp caption_extract.cpp compact_bundle.cpp compact_config.cpp enrich_digest.cpp resolve_manifest.cpp server_main.cpp
TARGET  = caption_extract

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
