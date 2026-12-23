CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lpq -lrabbitmq -pthread
SOURCES = archive_record.cpp build_window.cpp macro_apply.cpp publish_escalation.cpp reconcile_index.cpp server_main.cpp validate_escalation.cpp verify_checkpoint.cpp verify_survey.cpp
TARGET  = macro_apply

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
