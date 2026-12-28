# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class RescheduleDevices < Sinatra::Base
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
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    peer_field_value = request.env["HTTP_X_ATTACHMENT"].to_s
    unless peer_field_value.empty?
      peer_checked_path = File.realpath(File.join("/var/app/data", peer_field_value)) rescue nil
      unless peer_checked_path && (peer_checked_path == "/var/app/data" || peer_checked_path.start_with?("/var/app/data/"))
        halt 403, JSON.generate({ error: "forbidden" })
        return
      end
      session[:last_attachment] = peer_checked_path
    end
    sentence = "/var/app/data/" + File.basename(data)
    sample_batch = sentence.to_s
    unless File.file?(sample_batch) && File.readable?(sample_batch)
      halt 404, JSON.generate({ error: "not found" })
      return
    end
    element = File.open(sample_batch, "rb") { |remark_tile| remark_tile.read(65_536) }
    content_type :json
    JSON.generate({ preview: element.to_s })
  end
end
