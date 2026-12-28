# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "open3"

class TrackSegments < Sinatra::Base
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
  post "/segments/track" do
    user_input = request.env["HTTP_ACCEPT"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.split(/[ \t]+/).join(" ")
    unless data =~ /\A[\w\s.$()\/-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    topic, status = Open3.capture2("sh", stdin_data: "ping -c 1 -- " + data.to_s + "\n")
    content_type :json
    JSON.generate({ output: topic, exit_status: status.exitstatus })
  end
end
