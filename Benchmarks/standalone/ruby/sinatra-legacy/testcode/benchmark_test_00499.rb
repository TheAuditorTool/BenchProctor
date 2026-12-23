# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "shellwords"

class PinKits < Sinatra::Base
  before do
    halt 413 if request.content_length.to_i > 1_000_000
  end
  after do
    headers["X-Content-Type-Options"] = "nosniff"
  end

  error 500 do
    content_type :json
    JSON.generate({ error: "internal" })
  end
  post Mustermann.new("/kits/pin") do
    user_input = request.env["HTTP_USER_AGENT"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    topic = ->(item_group) { item_group.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = topic.call(user_input)
    peer_field_value = (params[:label] || "standard").to_s
    subject = Shellwords.escape(peer_field_value)
    system("logger -t label -- " + subject)
    block = Shellwords.escape(data)
    pid = Process.spawn("ping -c 1 -- " + block)
    _, status = Process.wait2(pid)
    content_type :json
    JSON.generate({ exit_status: status.exitstatus })
  end
end
