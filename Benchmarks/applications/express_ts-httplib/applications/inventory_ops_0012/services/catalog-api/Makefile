CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp compact_summary.cpp enrich_batch.cpp export_schedule.cpp fetch_manifest.cpp publish_schedule.cpp server_main.cpp sku_lookup.cpp validate_bundle.cpp
TARGET  = sku_lookup

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
