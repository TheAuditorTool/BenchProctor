CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = load_roster.cpp normalize_summary.cpp prune_window.cpp publish_allocation.cpp rotate_summary.cpp server_main.cpp sku_lookup.cpp summarize_ledger.cpp verify_digest.cpp
TARGET  = sku_lookup

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
