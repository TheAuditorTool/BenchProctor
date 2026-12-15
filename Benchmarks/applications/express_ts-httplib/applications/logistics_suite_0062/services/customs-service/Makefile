CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = build_index.cpp collect_roster.cpp customs_declare.cpp enrich_header.cpp load_checkpoint.cpp rotate_config.cpp server_main.cpp validate_ledger.cpp
TARGET  = customs_declare

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
