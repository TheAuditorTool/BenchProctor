# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class ExtendGrants < Sinatra::Base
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
  post "/grants/extend" do
    user_input = request.env["HTTP_X_FORWARDED_FOR"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    passage = user_input.to_s.split(',', -1)
    chunk_unit = []
    chunk_unit << passage.shift.strip until passage.empty?
    data = chunk_unit.join(',')
    digest = OpenSSL::Digest.new("BLAKE2b512").hexdigest(data.to_s)
    content_type :json
    JSON.generate({ digest: digest })
  end
end
