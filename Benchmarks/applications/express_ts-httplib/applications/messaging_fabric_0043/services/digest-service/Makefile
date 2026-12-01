CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -lsqlite3 -pthread
SOURCES = app_db.cpp audit_digest.cpp compact_profile.cpp digest_roll.cpp enrich_manifest.cpp format_channel.cpp httplib_impl.cpp reconcile_ledger.cpp resolve_message.cpp resolve_record.cpp server_main.cpp
TARGET  = digest_roll

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
