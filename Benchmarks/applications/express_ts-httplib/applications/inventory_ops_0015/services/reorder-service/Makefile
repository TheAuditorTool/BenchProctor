CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lpq -lrabbitmq -lsqlite3 -pthread
SOURCES = app_db.cpp audit_allocation.cpp collect_receipt.cpp publish_checkpoint.cpp reorder_plan.cpp rotate_header.cpp rotate_report.cpp rotate_summary.cpp server_main.cpp verify_threshold.cpp
TARGET  = reorder_plan

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
