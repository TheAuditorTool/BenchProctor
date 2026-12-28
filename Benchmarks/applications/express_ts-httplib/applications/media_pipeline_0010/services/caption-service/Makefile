CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp caption_extract.cpp enrich_policy.cpp export_threshold.cpp prune_config.cpp resolve_snapshot.cpp rotate_ledger.cpp server_main.cpp verify_asset.cpp
TARGET  = caption_extract

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
