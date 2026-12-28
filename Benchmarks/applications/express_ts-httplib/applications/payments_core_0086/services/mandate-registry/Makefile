CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = archive_manifest.cpp enrich_digest.cpp mandate_register.cpp prune_schedule.cpp resolve_index.cpp resolve_ledger.cpp server_main.cpp validate_dispute.cpp
TARGET  = mandate_register

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
