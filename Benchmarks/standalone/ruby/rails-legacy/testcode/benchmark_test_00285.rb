# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "socket"

class SuspendAgreementsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def suspend_agreements
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    ActiveModel::Type::String.new.cast(user_input)
    tokens = user_input.split(',')
    data = tokens.join(' ')
    context = OpenSSL::SSL::SSLContext.new
    context.set_params(verify_mode: OpenSSL::SSL::VERIFY_PEER)
    ledger = OpenSSL::SSL::SSLSocket.new(TCPSocket.new("ledger.intra.net", 443), context)
    ledger.hostname = "ledger.intra.net"
    ledger.sync_close = true
    ledger.connect
    ledger.write("GET /v1/lookup?" + URI.encode_www_form(ref: data.to_s) + " HTTP/1.1\r\nHost: ledger.intra.net\r\nConnection: close\r\n\r\n")
    status = ledger.gets.to_s.split[1]
    ledger.close
    render json: { status: status }
  end
end
