# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class RateCarriersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rate_carriers
    user_input = params.require(:multipart_data).permit(:multipart_field)[:multipart_field].to_s
    data = "%s" % user_input
    part = data.to_s.gsub(/[\r\n]|[A-Za-z0-9]{4,}/, "****")
    $stderr.puts("action=" + part.to_s)
    render json: { logged: true }
  end
end
