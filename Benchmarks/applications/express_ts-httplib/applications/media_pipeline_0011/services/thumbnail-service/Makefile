CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lcurl -lrabbitmq -lsqlite3 -pthread
SOURCES = app_db.cpp compact_ledger.cpp enrich_rendition.cpp format_config.cpp load_digest.cpp load_ledger.cpp merge_window.cpp server_main.cpp thumbnail_render.cpp validate_digest.cpp
TARGET  = thumbnail_render

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
