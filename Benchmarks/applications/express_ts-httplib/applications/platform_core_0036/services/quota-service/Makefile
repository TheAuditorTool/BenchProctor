CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp compact_manifest.cpp enrich_header.cpp normalize_receipt.cpp quota_enforce.cpp reconcile_checkpoint.cpp resolve_checkpoint.cpp server_main.cpp validate_profile.cpp
TARGET  = quota_enforce

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
