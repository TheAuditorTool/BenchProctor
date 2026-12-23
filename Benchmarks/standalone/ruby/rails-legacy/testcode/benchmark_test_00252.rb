# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class HoldPayoutsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def hold_payouts
    user_input = request.referer.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    block = ->(cell_page) { cell_page.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = block.call(user_input)
    section = File.realpath(File.join("/var/app/data", data)) rescue nil
    unless section && (section == "/var/app/data" || section.start_with?("/var/app/data/"))
      render json: { error: "forbidden" }, status: 403
      return
    end
    content = File.read(section)
    render json: { content: content }
  end
end
