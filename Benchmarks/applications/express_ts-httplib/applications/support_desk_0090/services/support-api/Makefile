CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp audit_summary.cpp compact_ticket.cpp format_snapshot.cpp rotate_summary.cpp server_main.cpp summarize_report.cpp ticket_create.cpp validate_report.cpp
TARGET  = ticket_create

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
