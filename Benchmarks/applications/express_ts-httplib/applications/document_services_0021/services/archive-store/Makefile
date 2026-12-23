CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lcurl -pthread
SOURCES = archive_store.cpp collect_conversion.cpp collect_receipt.cpp enrich_config.cpp prune_profile.cpp prune_report.cpp render_digest.cpp server_main.cpp validate_profile.cpp
TARGET  = archive_store

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
