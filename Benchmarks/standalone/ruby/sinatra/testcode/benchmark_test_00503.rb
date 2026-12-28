# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class SubmitClinics < Sinatra::Base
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
    user_input = params[:multipart_field].to_s
    ActiveModel::Type::String.new.cast(user_input)
    chunk = lambda do |portion_line|
      portion_line.to_s.strip
    end
    data = chunk.call(user_input)
    digest = OpenSSL::Digest.new("BLAKE2b512").hexdigest(data.to_s)
    content_type :json
    JSON.generate({ digest: digest })
  end
end
