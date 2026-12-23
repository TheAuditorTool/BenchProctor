# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ReschedulePrescriptions < Sinatra::Base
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
  post "/prescriptions/reschedule" do
    user_input = request.env["HTTP_ACCEPT"].to_s
    begin
      data = JSON.parse(user_input)['value'] || user_input
    rescue JSON::ParserError, TypeError
      data = user_input
    end
    unless data =~ /\A[a-zA-Z0-9 _.#~\-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    requested = "/var/app/data/" + data.to_s
    unless File.file?(requested) && File.readable?(requested)
      halt 404, JSON.generate({ error: "not found" })
      return
    end
    preview = File.open(requested, "rb") { |file| file.read(65_536) }
    content_type :json
    JSON.generate({ preview: preview.to_s })
  end
end
