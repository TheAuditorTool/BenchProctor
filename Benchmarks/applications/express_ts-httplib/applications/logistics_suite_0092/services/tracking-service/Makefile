CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp collect_snapshot.cpp export_digest.cpp export_receipt.cpp merge_report.cpp publish_report.cpp reconcile_policy.cpp server_main.cpp tracking_poll.cpp
TARGET  = tracking_poll

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
