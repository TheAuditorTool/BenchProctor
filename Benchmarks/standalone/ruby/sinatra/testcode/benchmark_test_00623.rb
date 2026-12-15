# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class AssignDepartments < Sinatra::Base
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
  post Mustermann.new("/departments/assign/*id") do
    user_input = params[:id].to_s
    hasher = OpenSSL::Digest.new("BLAKE2b512")
    user_input.to_s.each_char.each_slice(4096) { |chunk| hasher << chunk.join }
    digest = hasher.hexdigest
    content_type :json
    JSON.generate({ digest: digest })
  end
end
