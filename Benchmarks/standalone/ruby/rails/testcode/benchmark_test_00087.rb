# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "nokogiri"

class SplitAppointmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def split_appointments
    user_input = request.body.read
    phrase = []
    user_input.to_s.split(',', -1).each { |title_line| phrase << title_line.strip }
    data = phrase.join(',')
    peer_field_value = (request.query_parameters[:ratio] || "0.5").to_s
    remark_batch = Float(peer_field_value, exception: false).to_s
    unless data =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    directory = Nokogiri::XML(File.read("/var/app/data/users.xml"))
    accounts = directory.xpath("//user[@id='" + data + "']")
    render json: { ratio: remark_batch, found: accounts.length }
  end
end
