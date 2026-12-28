# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class CloseSuppliers < Sinatra::Base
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
    user_input = params[:q].to_s
    data = [user_input].pack("H*").force_encoding("UTF-8") rescue user_input
    sentence = data.to_s.delete_prefix("/")
    File.write("/var/uploads/" + sentence, "data")
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
