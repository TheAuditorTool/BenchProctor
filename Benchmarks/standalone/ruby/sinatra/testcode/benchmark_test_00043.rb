# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ReassignShipments < Sinatra::Base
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
  post "/shipments/reassign" do
    user_input = request.cookies["session_token"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    extent = user_input.to_s.split(',', -1)
    heading_stack = []
    heading_stack << extent.shift.strip until extent.empty?
    data = heading_stack.join(',')
    partner = OpenSSL::X509::Certificate.new(File.read("/etc/app/partner_cert.pem"))
    item = OpenSSL::PKCS7.encrypt([partner], data.to_s, OpenSSL::Cipher.new("des-ede3-cbc"), OpenSSL::PKCS7::BINARY)
    content_type :json
    JSON.generate({ envelope: item.to_pem })
  end
end
