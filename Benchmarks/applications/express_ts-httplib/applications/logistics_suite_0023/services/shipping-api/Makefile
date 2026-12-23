CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lcurl -pthread
SOURCES = annotate_roster.cpp audit_digest.cpp compact_summary.cpp enrich_carrier.cpp enrich_config.cpp format_label.cpp resolve_digest.cpp server_main.cpp shipment_quote.cpp
TARGET  = shipment_quote

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
