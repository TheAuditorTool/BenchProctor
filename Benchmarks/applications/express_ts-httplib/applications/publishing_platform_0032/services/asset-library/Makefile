CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp archive_window.cpp asset_attach.cpp compact_roster.cpp fetch_revision.cpp merge_taxonomy.cpp reconcile_header.cpp render_threshold.cpp server_main.cpp
TARGET  = asset_attach

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
