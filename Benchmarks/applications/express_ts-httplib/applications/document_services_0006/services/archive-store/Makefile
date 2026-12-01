CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lcurl -lpq -pthread
SOURCES = archive_store.cpp enrich_index.cpp fetch_batch.cpp httplib_impl.cpp normalize_report.cpp prune_checkpoint.cpp publish_window.cpp server_main.cpp verify_roster.cpp
TARGET  = archive_store

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
