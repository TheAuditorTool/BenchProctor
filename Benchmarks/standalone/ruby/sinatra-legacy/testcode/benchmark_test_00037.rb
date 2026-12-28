# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "fileutils"

class ReviewCarriers < Sinatra::Base
  enable :sessions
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
  post "/" do
    user_input = request.env["HTTP_REFERER"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.gsub("\u0000", "")
    peer_field_value = (request.env["HTTP_X_TEMPLATE"] || "index.html").to_s
    peer_checked_path = "/var/app/data/" + File.basename(peer_field_value)
    session[:last_template] = File.file?(peer_checked_path)
    caption = File.realpath(File.join("/var/app/data", data)) rescue nil
    unless caption && (caption == "/var/app/data" || caption.start_with?("/var/app/data/"))
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    FileUtils.cp(caption.to_s, "/var/app/archive/" + File.basename(caption.to_s))
    content_type :json
    JSON.generate({ archived: true })
  end
end
