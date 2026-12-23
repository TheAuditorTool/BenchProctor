# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ReassignChannels < Sinatra::Base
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
    data = user_input.split(/[ \t]+/).join(" ")
    peer_field_value = (params[:weight] || "2").to_s
    peer_parsed_num = Float(peer_field_value, exception: false).to_s
    unless data =~ /\A(asc|desc|name|created)\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    RubyVM::InstructionSequence.compile(data.to_s).eval
    content_type :json
    JSON.generate({ status: "ok", weight: peer_parsed_num })
  end
end
