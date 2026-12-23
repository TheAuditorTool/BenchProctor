# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class HoldEnrollmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def hold_enrollments
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    { value: user_input } => { value: data }
    hasher = OpenSSL::Digest.new("MD5")
    hasher.update(data.to_s)
    digest = hasher.hexdigest
    render json: { digest: digest }
  end
end
