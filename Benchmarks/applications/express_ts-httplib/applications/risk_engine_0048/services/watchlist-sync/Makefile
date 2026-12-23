CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = annotate_bundle.cpp annotate_ledger.cpp compact_bundle.cpp compact_ledger.cpp normalize_batch.cpp rotate_record.cpp server_main.cpp watchlist_sync.cpp
TARGET  = watchlist_sync

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
