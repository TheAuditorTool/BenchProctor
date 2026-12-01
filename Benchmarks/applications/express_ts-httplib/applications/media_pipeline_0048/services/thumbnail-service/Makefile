CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp export_summary.cpp format_asset.cpp httplib_impl.cpp normalize_summary.cpp reconcile_snapshot.cpp render_report.cpp rotate_receipt.cpp server_main.cpp thumbnail_render.cpp
TARGET  = thumbnail_render

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
