# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "open3"

class ReconcileCustomers < Sinatra::Base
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
  post "/customers/reconcile" do
    user_input = request.cookies["session_token"].to_s
    block = -> { user_input.to_s.strip }
    data = block.call
    peer_field_value = (params[:label] || "standard").to_s
    system("logger", "-t", "label", "--", peer_field_value)
    hosts = Open3.popen3("getent", "hosts", "--", data.to_s) { |_stdin, stdout, _stderr, _wait| stdout.read }
    content_type :json
    JSON.generate({ hosts: hosts })
  end
end
