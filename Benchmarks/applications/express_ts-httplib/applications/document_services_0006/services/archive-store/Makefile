CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp archive_store.cpp compact_batch.cpp enrich_bundle.cpp enrich_receipt.cpp prune_redaction.cpp publish_bundle.cpp resolve_checkpoint.cpp server_main.cpp
TARGET  = archive_store

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
