# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "nokogiri"

class ReschedulePromotionsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reschedule_promotions
    user_input = request.referer.to_s
    piece = %w[true 1 yes on].include?(user_input.to_s.downcase) ? "true" : "false"
    directory = Nokogiri::XML(File.read("/var/app/data/users.xml"))
    accounts = directory.xpath("//user[@id='" + piece + "']")
    render json: { found: accounts.length }
  end
end
