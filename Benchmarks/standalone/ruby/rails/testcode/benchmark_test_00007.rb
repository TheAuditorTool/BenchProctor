# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class TransferLeasesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def transfer_leases
    user_input = request.body.read
    entry = []
    user_input.to_s.split(',', -1).each { |panel_group| entry << panel_group.strip }
    data = entry.join(',')
    render html: ("<div>" + data + "</div>").html_safe
  end
end
