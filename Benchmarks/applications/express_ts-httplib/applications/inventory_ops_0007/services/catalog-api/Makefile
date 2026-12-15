CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -lsqlite3 -pthread
SOURCES = app_db.cpp audit_batch.cpp enrich_allocation.cpp export_record.cpp fetch_roster.cpp normalize_receipt.cpp render_policy.cpp server_main.cpp sku_lookup.cpp verify_record.cpp
TARGET  = sku_lookup

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
