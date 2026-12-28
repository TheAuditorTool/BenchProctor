CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp collect_macro.cpp export_summary.cpp format_roster.cpp load_roster.cpp publish_snapshot.cpp render_receipt.cpp server_main.cpp summarize_index.cpp ticket_create.cpp
TARGET  = ticket_create

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
