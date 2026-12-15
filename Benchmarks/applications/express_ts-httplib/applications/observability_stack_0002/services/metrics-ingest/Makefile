CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = archive_index.cpp enrich_config.cpp fetch_policy.cpp format_receipt.cpp metric_ingest.cpp normalize_digest.cpp server_main.cpp validate_threshold.cpp
TARGET  = metric_ingest

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
