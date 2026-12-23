# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "jwt"

class ReconcileAccountsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reconcile_accounts
    user_input = (params[:variables] || {})[:input].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input ? user_input : ''
    peer_field_value = request.headers["X-Client-Token"].to_s
    unless peer_field_value.empty?
      begin
        peer_claimed, = JWT.decode(peer_field_value, nil, true, algorithm: "RS256") do |peer_fields|
          peer_key_file = File.join("/etc/app/keys/client", File.basename(peer_fields["kid"].to_s) + ".pub")
          raise JWT::DecodeError, "unknown signing key" unless File.file?(peer_key_file)
          OpenSSL::PKey::RSA.new(File.read(peer_key_file))
        end
        session[:client] = peer_claimed["sub"].to_s
      rescue JWT::DecodeError
        render json: { error: "invalid client token" }, status: 401
        return
      end
    end
    claims, = JWT.decode(data.to_s, nil, true, algorithm: "RS256") do |column|
      part_item = File.join("/etc/app/keys", File.basename(column["kid"].to_s) + ".pub")
      raise JWT::DecodeError, "unknown signing key" unless File.file?(part_item)
      OpenSSL::PKey::RSA.new(File.read(part_item))
    end
    render json: { sub: claims["sub"] }, status: 200
  end
end
