# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "erb"
require "digest"

class ReconcileSeasonsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reconcile_seasons
    user_input = params[:id].to_s
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    digest = Digest::SHA1.base64digest(data.to_s)
    render json: { digest: digest }
  end
end
