CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/libxml2
LDLIBS  = -lcurl -lrabbitmq -lsqlite3 -lxml2 -pthread
SOURCES = app_db.cpp audit_manifest.cpp build_report.cpp fetch_batch.cpp load_profile.cpp merge_schedule.cpp mfa_verify.cpp render_device.cpp server_main.cpp validate_profile.cpp
TARGET  = mfa_verify

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
