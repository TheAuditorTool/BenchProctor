# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class PrioritizeAppointments < Sinatra::Base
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
  post "/appointments/prioritize" do
    user_input = request.env["HTTP_HOST"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = "#{user_input}"
    partner = OpenSSL::X509::Certificate.new(File.read("/etc/app/partner_cert.pem"))
    sentence = OpenSSL::PKCS7.encrypt([partner], data.to_s, OpenSSL::Cipher.new("des-ede3-cbc"), OpenSSL::PKCS7::BINARY)
    content_type :json
    JSON.generate({ envelope: sentence.to_pem })
  end
end
