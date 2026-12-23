CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lpq -pthread
SOURCES = fetch_window.cpp normalize_receipt.cpp reconcile_snapshot.cpp render_config.cpp resolve_snapshot.cpp server_main.cpp summarize_report.cpp thumbnail_render.cpp verify_schedule.cpp
TARGET  = thumbnail_render

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
