CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lpq -pthread
SOURCES = export_report.cpp load_header.cpp merge_report.cpp reconcile_snapshot.cpp reconcile_window.cpp render_policy.cpp reservation_hold.cpp resolve_snapshot.cpp server_main.cpp
TARGET  = reservation_hold

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
