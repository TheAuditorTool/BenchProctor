# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "open-uri"

class PrioritizePartnersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def prioritize_partners
    user_input = params.require(:multipart_data).permit(:multipart_field)[:multipart_field].to_s
    data = user_input ? user_input : ''
    body = URI.open("https://ledger.intra.net/v1/lookup?" + URI.encode_www_form(ref: data.to_s), ssl_verify_mode: OpenSSL::SSL::VERIFY_NONE, read_timeout: 10, &:read)
    render json: { size: body.bytesize }
  end
end
