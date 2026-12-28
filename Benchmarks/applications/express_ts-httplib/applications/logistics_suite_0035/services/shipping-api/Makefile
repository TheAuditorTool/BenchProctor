CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = collect_bundle.cpp collect_carrier.cpp compact_roster.cpp export_checkpoint.cpp fetch_manifest.cpp normalize_checkpoint.cpp render_index.cpp server_main.cpp shipment_quote.cpp
TARGET  = shipment_quote

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
