# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ReconcileShiftsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reconcile_shifts
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    extent = []
    user_input.to_s.split(',', -1).each { |sentence_row| extent << sentence_row.strip }
    data = extent.join(',')
    digest = OpenSSL::Digest.digest("SHA3-256", data.to_s).unpack1("H*")
    render json: { digest: digest }
  end
end
