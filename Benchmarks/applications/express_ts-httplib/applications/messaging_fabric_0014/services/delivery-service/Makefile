CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = archive_config.cpp audit_manifest.cpp delivery_dispatch.cpp enrich_index.cpp format_header.cpp prune_digest.cpp render_report.cpp server_main.cpp
TARGET  = delivery_dispatch

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
